using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities.Common;

namespace VantaAPI.Domain.Entities
{
    public class ProductImage:BaseEntity
    {
        public Guid ProductID { get; set; }
        public string ImageUrl { get; set; }
        public bool IsMain { get; set; }

        public Product Product { get; set; }
    }
}
