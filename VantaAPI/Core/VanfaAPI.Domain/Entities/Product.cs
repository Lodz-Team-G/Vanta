using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities.Common;

namespace VantaAPI.Domain.Entities
{
    public class Product : BaseEntity
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public int Stock {  get; set; }
        public long Price { get; set; }
        public Guid? CategoryId { get; set; }
        public Category? Category { get; set; }
        public ICollection<CartItem> CartItems { get; set; }
            = new List<CartItem>();

        public ICollection<ProductImage> ProductImages { get; set; }
        public ProductModel ProductModel { get; set; }

    }
}
