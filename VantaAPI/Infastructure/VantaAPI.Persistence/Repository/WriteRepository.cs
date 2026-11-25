using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Application.Repositories;
using VantaAPI.Domain.Entities.Common;
using VantaAPI.Persistence.Contexts;


namespace VantaAPI.Persistence.Repository
{
    public class WriteRepository<T> : IWrirteRepository<T> where T : BaseEntity
    {
        readonly private VantaAPIbContexts _contexts;

        public WriteRepository(VantaAPIbContexts vantaAPIbContexts)
        {
            _contexts = vantaAPIbContexts;
        }

        public DbSet<T> Table => _contexts.Set<T>();

        public async Task<bool> AddAsync(T entity)
        {
            EntityEntry<T> entityEntry = await Table.AddAsync(entity);
            return entityEntry.State == EntityState.Added;
        }

        public async Task<bool> AddRangeAsync(List<T> entity)
        {
            await Table.AddRangeAsync(entity);
            return true;
        }

        public bool Remove(T entity)
        {
            EntityEntry<T> entityState = Table.Remove(entity);
            return entityState.State == EntityState.Deleted;
        }

        public async Task<bool> RemoveById(string Id)
        {
            T model = await Table.FindAsync(Guid.Parse(Id));
            EntityEntry<T> entityEntry = Table.Remove(model);
            return entityEntry.State == EntityState.Deleted;
        }


        public bool RemoveRange(List<T> entities)
        {
            Table.RemoveRange(entities);
            return true;
        }

        public async Task<bool> SaveAsync()
        {
           await _contexts.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UpdateAsync(T entity)
        {
            EntityEntry<T> entityEntry = Table.Update(entity);
            return entityEntry.State == EntityState.Modified;
        }
    
      
    }
}
