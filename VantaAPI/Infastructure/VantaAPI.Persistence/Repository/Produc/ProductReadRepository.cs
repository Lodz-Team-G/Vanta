using VantaAPI.Application.Repositories;
using VantaAPI.Domain.Entities;
using VantaAPI.Persistence.Contexts;

namespace VantaAPI.Persistence.Repository
{
    public class ProductReadRepository
        : ReadRepository<Product>, IProductReadRepository
    {
        public ProductReadRepository(VantaAPIbContexts context)
            : base(context)
        {
        }
    }
}