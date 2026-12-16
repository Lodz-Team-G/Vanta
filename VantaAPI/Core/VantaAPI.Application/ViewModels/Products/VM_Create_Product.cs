using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Application.ViewModels.Category;

namespace VantaAPI.Application.ViewModels.Products
{
    public class VM_Create_Product
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public int Stock { get; set; }
        public long Price { get; set; }

        public Guid? CategoryId { get; set; }
        public List<VM_Create_ProductImage> Images { get; set; }
        = new();
    }
}
