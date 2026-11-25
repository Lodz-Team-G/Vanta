using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities.Common;


namespace VantaAPI.Application.Repositories
{
    public interface IWrirteRepository<T> : IRepository<T> where T : BaseEntity
    {
        Task<bool> AddAsync(T entity);
        Task<bool> AddRangeAsync(List<T> entity);
        bool Remove(T entity);
        Task<bool> RemoveById(string Id);
        bool RemoveRange(List<T> entities);
        Task<bool> UpdateAsync(T entity);

        Task<bool> SaveAsync();

    }
}
