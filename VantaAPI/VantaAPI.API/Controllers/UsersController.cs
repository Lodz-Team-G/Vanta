using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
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

            return Ok(_userReadRepository.GetAll());
        }

        [HttpPost]

        public async Task<IActionResult> Post(VM_Create_User model) 
        {
            await _userWriteRepository.AddAsync(new() 
            {
                FirstName = model.FirstName,
                LastName = model.LastName,
                Email = model.Email,
                
            });
            await _userWriteRepository.SaveAsync();
            return StatusCode((int)HttpStatusCode.Created);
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

    }
}
