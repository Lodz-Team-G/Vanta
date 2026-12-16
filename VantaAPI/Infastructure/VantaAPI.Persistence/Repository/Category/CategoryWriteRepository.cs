using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Application.Repositories;
using VantaAPI.Domain.Entities;
using VantaAPI.Persistence.Contexts;

namespace VantaAPI.Persistence.Repository
{
    internal class CategoryWriteRepository : WriteRepository<Category>, ICategoryWriteRepository
    {
        public CategoryWriteRepository(VantaAPIbContexts vantaAPIbContexts) : base(vantaAPIbContexts)
        {
        }
    }
}
