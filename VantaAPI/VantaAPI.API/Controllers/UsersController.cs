using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using VantaAPI.Application.Abstraction;
using VantaAPI.Application.Repositories;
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

        public async Task GetUser() 
        {
            await _userWriteRepository.AddAsync(new User
            {
                Id = Guid.NewGuid(),
                FirstName = "Emir",
                LastName = "Yilmaz",
                Email = "test@gmail.com"
            });

            await _userWriteRepository.SaveAsync();
        }

    }
}
