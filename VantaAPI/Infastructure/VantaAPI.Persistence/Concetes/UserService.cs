using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Application.Abstraction;
using VantaAPI.Domain.Entities;

namespace VantaAPI.Persistence.Concretes
{
    public class UserService: IUserService
    {
        public UserService() { }

        public List<User> GetUsers()
        {
            return null;
        }
    }
}
