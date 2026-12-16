using ECommerce.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Application.Abstraction;
using VantaAPI.Application.Repositories;
using VantaAPI.Persistence.Concretes;
using VantaAPI.Persistence.Contexts;
using VantaAPI.Persistence.Repository;


namespace VantaAPI.Persistence
{
    public static class ServiceRegistraiton
    {
        public static void AddPersistenceServices(
    this IServiceCollection serviceCollection,
    IConfiguration configuration)
        {
            serviceCollection.AddDbContext<VantaAPIbContexts>(
                options => options.UseNpgsql(
                    configuration.GetConnectionString("PostgreSQL")));

            serviceCollection.AddScoped<IUserService, UserService>();

            serviceCollection.AddScoped<IUserReadRepository, UserReadRepository>();
            serviceCollection.AddScoped<IUserWriteRepository, UserWriteRepository>();

            serviceCollection.AddScoped<IProductReadRepository, ProductReadRepository>();
            serviceCollection.AddScoped<IProductWriteRepository, ProductWriteRepository>();
            serviceCollection.AddScoped<IProductImageReadRepository, ProductImageReadRepository>();
            serviceCollection.AddScoped<IProductImageWriteRepository, ProductImageWriteRepository>();

            serviceCollection.AddScoped<ICategoryWriteRepository, CategoryWriteRepository>();
            serviceCollection.AddScoped<ICategoryReadRepository, CategoryReadRepository>();

            serviceCollection.AddScoped<IOrderReadRepository, OrderReadRepository>();
            serviceCollection.AddScoped<IOrderWriteRepository, OrderWriteRepository>();
        }

    }
}
