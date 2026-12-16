using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using VantaAPI.Domain.Entities;
using VantaAPI.Application.Repositories;
using VantaAPI.Application.ViewModels.Category;

namespace VantaAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryReadRepository _categoryReadRepository;
        private readonly ICategoryWriteRepository _categoryWriteRepository;

        public CategoriesController(
            ICategoryReadRepository categoryReadRepository,
            ICategoryWriteRepository categoryWriteRepository)
        {
            _categoryReadRepository = categoryReadRepository;
            _categoryWriteRepository = categoryWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var categories = await _categoryReadRepository
                .GetAll()
                .Select(c => new
                {
                    c.Id,
                    c.Name,
                    c.Description
                })
                .ToListAsync();

            return Ok(categories);
        }

        // GET BY ID
        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var category = await _categoryReadRepository
                .GetAll()
                .Where(c => c.Id == id)
                .Select(c => new
                {
                    c.Id,
                    c.Name,
                    c.Description
                })
                .FirstOrDefaultAsync();

            if (category == null)
                return NotFound("Category not found.");

            return Ok(category);
        }

        [HttpPost]
        public async Task<IActionResult> Post(VM_Create_Category model)
        {
            if (string.IsNullOrWhiteSpace(model.Name))
                return BadRequest("Category name is required.");

            var name = model.Name.Trim();

            var exists = await _categoryReadRepository
                .GetAll()
                .AnyAsync(c => c.Name.ToLower() == name.ToLower());

            if (exists)
                return Conflict("Category already exists.");

            var category = new Category
            {
                Id = Guid.NewGuid(),
                Name = name,
                Description = model.Description,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            await _categoryWriteRepository.AddAsync(category);
            await _categoryWriteRepository.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = category.Id },
                new
                {
                    category.Id,
                    category.Name,
                    category.Description
                });
        }

        // PUT
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Put(Guid id, VM_Update_Category model)
        {
            if (string.IsNullOrWhiteSpace(model.Name))
                return BadRequest("Category name is required.");

            var category = await _categoryReadRepository
                .GetAll()
                .FirstOrDefaultAsync(c => c.Id == id);

            if (category == null)
                return NotFound("Category not found.");

            var name = model.Name.Trim();

            var exists = await _categoryReadRepository
                .GetAll()
                .AnyAsync(c => c.Id != id &&
                    c.Name.ToLower() == name.ToLower());

            if (exists)
                return Conflict("Category already exists.");

            category.Name =name;
            category.Description = model.Description;
            category.UpdatedAt = DateTime.UtcNow;

            _categoryWriteRepository.UpdateAsync(category);

            await _categoryWriteRepository.SaveAsync();

            return Ok(new
            {
                category.Id,
                category.Name,
                category.Description
            });
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var category = await _categoryReadRepository
                .GetAll()
                .FirstOrDefaultAsync(c => c.Id == id);

            if (category == null)
                return NotFound("Category not found.");

            var hasProducts = await _categoryReadRepository
                .GetAll()
                .AnyAsync(c => c.Id == id && c.Products.Any());

            if (hasProducts)
                return Conflict(
                    "Cannot delete a category containing products.");

            _categoryWriteRepository.Remove(category);

            await _categoryWriteRepository.SaveAsync();

            return NoContent();
        }
    }
}