using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace VantaAPI.Application.ViewModels.Users
{
    public class VM_Create_User
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        [MinLength(8)]
        public string Password { get; set; }
    }
}
