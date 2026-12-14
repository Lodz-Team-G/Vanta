using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities;
using VantaAPI.Domain.Entities.Common;

namespace VantaAPI.Persistence.Contexts
{
    public class VantaAPIbContexts : DbContext
    {
        public VantaAPIbContexts(DbContextOptions options) : base(options)
        {
            
        }
        public DbSet<Product> Products { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<Address> Address { get; set; }
        public DbSet<ProductImage> ProductImages { get; set; }
        public DbSet<ProductModel> ProductModels { get; set; }

        public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            var datas = ChangeTracker.Entries<BaseEntity>();

            foreach(var data in datas) 
            {
                data.Entity.UpdatedAt = DateTime.UtcNow;
                if(data.State == EntityState.Added) 
                {
                    data.Entity.CreatedAt = DateTime.UtcNow;
                }
            }
            return base.SaveChangesAsync(cancellationToken);
        }
    }
}
