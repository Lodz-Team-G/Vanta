using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities.Common;

namespace VantaAPI.Domain.Entities
{
    public class ProductModel:BaseEntity
    {
		public Guid ProductId { get; set; }
		public string ModelUrl { get; set; }

		public Product Product { get; set; }
	}
}
