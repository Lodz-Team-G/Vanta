using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using VantaAPI.Application.Abstraction;
using VantaAPI.Persistence.Concretes;

namespace VantaAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService) 
        {
            _userService = userService; 
        }
        public IActionResult GetUser() 
        {
            _userService.GetUsers();
            return Ok();
        }

    }
}
