using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net;
using VantaAPI.Application.Abstraction;
using VantaAPI.Application.Repositories;
using VantaAPI.Application.ViewModels.Users;
using VantaAPI.Domain.Entities;
using VantaAPI.Persistence.Concretes;

namespace VantaAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        readonly private IUserReadRepository _userReadRepository;
        readonly private IUserWriteRepository _userWriteRepository;  



        public UsersController(IUserWriteRepository userWriteRepository, IUserReadRepository userReadRepository) 
        {
            _userReadRepository = userReadRepository;
            _userWriteRepository = userWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetUser()
        {
            var users = await _userReadRepository
                .GetAll()
                .Select(u => new
                {
                    u.Id,
                    u.FirstName,
                    u.LastName,
                    u.Email,
                    u.Role
                })
                .ToListAsync();

            return Ok(users);
        }

        [HttpPost]
        public async Task<IActionResult> Post(VM_Create_User model)
        {
            var email = model.Email.Trim().ToLowerInvariant();

            var exists = await _userReadRepository
                .GetAll()
                .AnyAsync(u => u.Email.ToLower() == email);

            if (exists)
                return Conflict("Email already exists.");

            var user = new User
            {
                Id = Guid.NewGuid(),
                FirstName = model.FirstName.Trim(),
                LastName = model.LastName.Trim(),
                Email = email,
                Role = UserRole.Customer,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            var passwordHasher = new PasswordHasher<User>();

            user.PasswordHash = passwordHasher.HashPassword(
                user, model.Password
            );

            await _userWriteRepository.AddAsync(user);
            await _userWriteRepository.SaveAsync();

            return StatusCode(201, new
            {
                user.Id,
                user.FirstName,
                user.LastName,
                user.Email
            });
        }

        [HttpPut]
        public async Task<IActionResult> Put(VM_Update_User model) 
        {
            User user = await _userReadRepository.GetByIdAsync(model.Id);
            user.FirstName = model.FirstName;
            user.LastName = model.LastName;
            user.Email = model.Email;
            await _userWriteRepository.SaveAsync();
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id) 
        {
            await _userWriteRepository.RemoveById(id);
            await _userWriteRepository.SaveAsync();
            return Ok();
        }


        [HttpPost("login")]
        public async Task<IActionResult> Login(VM_Login_User model)
        {
            var email = model.Email.Trim().ToLowerInvariant();

            var user = await _userReadRepository
                .GetAll()
                .FirstOrDefaultAsync(u => u.Email.ToLower() == email);

            if (user == null || string.IsNullOrEmpty(user.PasswordHash))
                return Unauthorized("Invalid email or password.");

            var passwordHasher = new PasswordHasher<User>();

            var result = passwordHasher.VerifyHashedPassword(
                user,
                user.PasswordHash,
                model.Password
            );

            if (result == PasswordVerificationResult.Failed)
                return Unauthorized("Invalid email or password.");

            return Ok(new
            {
                user.Id,
                user.FirstName,
                user.LastName,
                user.Email
            });
        }


    }
}
