using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Application.Repositories;
using VantaAPI.Domain.Entities.Common;
using VantaAPI.Persistence.Contexts;

namespace VantaAPI.Persistence.Repository
{
    public class ReadRepository<T> : IReadRepository<T> where T :  BaseEntity
    {
        private readonly VantaAPIbContexts _context;
        
        public ReadRepository(VantaAPIbContexts vantaAPIbContexts) 
        {
            _context = vantaAPIbContexts;
        }

        public DbSet<T> Table => _context.Set<T>();

        public IQueryable<T> GetAll(bool tracking = true)
        {
            var query = Table.AsQueryable();
            if (!tracking) 
            {
                query = query.AsNoTracking();
            }
            return query;
        }

        public async Task<T>  GetByIdAsync(string id, bool tracking = true)
        {
            var query = Table.AsQueryable();
            if (!tracking)
            {
                query = query.AsNoTracking();
            }
            return  await query.FirstOrDefaultAsync(data => data.Id == Guid.Parse(id));
        }

        public async Task<T> GetSingleAsync(Expression<Func<T, bool>> expression, bool tracking = true)
        {
            var query =  Table.AsQueryable();
            if(tracking == false) 
            {
                query = query.AsNoTracking();
            }

            return await query.FirstOrDefaultAsync();
        }

        public IQueryable<T> GetWhere(Expression<Func<T, bool>> expression, bool tracking = true)
        {
            var query = Table.Where(expression);
            if (!tracking)
            {
                query = query.AsNoTracking();
            }
            return query;
        }
    }
}
