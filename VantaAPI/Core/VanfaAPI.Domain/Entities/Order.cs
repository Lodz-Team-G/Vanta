using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities.Common;

namespace VantaAPI.Domain.Entities
{
    public class Order: BaseEntity
    {
        public string Address {  get; set; }
        public ICollection<Product> Products { get; set; }
        public  User User { get; set; }
    }
}
