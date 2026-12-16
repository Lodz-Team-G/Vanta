using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net;
using VantaAPI.Application.Repositories;
using VantaAPI.Application.ViewModels.Products;
using VantaAPI.Domain.Entities;
using VantaAPI.Persistence.Repository;

namespace VantaAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        readonly private IProductReadRepository _productReadRepository;
        readonly private IProductWriteRepository _productWriteRepository;

        readonly private IProductImageWriteRepository _productWriteImageRepository;
        readonly private IProductImageReadRepository _productImageReadRepository;

        readonly private ICategoryReadRepository _categoryReadRepository;

        public ProductsController(
            IProductWriteRepository productWriteRepository,
            IProductReadRepository productReadRepository, IProductImageWriteRepository productImageWriteRepository, IProductImageReadRepository productImageReadRepository, ICategoryReadRepository categoryReadRepository)
        {
            _productReadRepository = productReadRepository;
            _productWriteRepository = productWriteRepository;

            _productImageReadRepository = productImageReadRepository;
            _productWriteImageRepository = productImageWriteRepository;
            _categoryReadRepository = categoryReadRepository;

        }

        [HttpGet]
        public async Task<IActionResult> GetProduct()
        {
                var products = await _productReadRepository.GetAll().Include(p => p.ProductImages).ToListAsync(); 
                return Ok(products);
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetProductById(Guid id)
        {
            var product = await _productReadRepository
                .GetAll()
                .Include(p => p.ProductImages)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (product == null)
                return NotFound();

            return Ok(product);
        }

        [HttpPost]
        public async Task<IActionResult> Post(VM_Create_Product model)
        {

            if (model.CategoryId.HasValue)
            {
                var exists = await _categoryReadRepository
                    .GetAll()
                    .AnyAsync(c => c.Id == model.CategoryId.Value);

                if (!exists)
                    return BadRequest("Category not found.");
            }

            await _productWriteRepository.AddAsync(new()
            {
                Name = model.Name,
                Description = model.Description,
                Price = model.Price,
                Stock = model.Stock,
                CategoryId = model.CategoryId,


                ProductImages = model.Images.Select(image => new ProductImage
                {
                    ImageUrl = image.ImageUrl,
                    IsMain = image.IsMain

                }).ToList()
            });

            await _productWriteRepository.SaveAsync();

            return StatusCode((int)HttpStatusCode.Created);
        }

        [HttpPut]
        public async Task<IActionResult> Put(VM_Update_Product model)
        {
            Product? product = await _productReadRepository
                .GetAll()
                .Include(p => p.ProductImages)
                .FirstOrDefaultAsync(p => p.Id == Guid.Parse(model.Id));

            if (product == null)
                return NotFound();

            product.Name = model.Name;
            product.Description = model.Description;
            product.Price = model.Price;
            product.Stock = model.Stock;
            product.CategoryId = model.CategoryId;

            product.ProductImages.Clear();

            foreach (var image in model.Images)
            {
                product.ProductImages.Add(new ProductImage
                {
                    ImageUrl = image.ImageUrl,
                    IsMain = image.IsMain
                });
            }

            await _productWriteRepository.SaveAsync();

            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            await _productWriteRepository.RemoveById(id);
            await _productWriteRepository.SaveAsync();

            return Ok();
        }
    }
}