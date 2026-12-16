using System.ComponentModel.DataAnnotations;

namespace VantaAPI.Application.ViewModels.Users
{
    public class VM_Login_User
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }
    }
}