using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using VantaAPI.Domain.Entities.Common;

namespace VantaAPI.Domain.Entities
{
    public class Address:BaseEntity
    {
        public Guid UserId { get; set; }
        public string Title { get; set; }
        public string Country { get; set; }
        public string City { get; set; }
        public string Street { get; set; }
        public string PostalCode { get; set; }
        public string FullAddress { get; set; }
        public User User { get; set; }
    }
}
