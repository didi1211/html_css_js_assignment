using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApi.Data;
using WebApi.Models;
using System.Collections.Generic;
using System.Threading.Tasks;


namespace WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NewsletterSubscriptionController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public NewsletterSubscriptionController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        private static List<NewsletterSubscription> subscriptions = new List<NewsletterSubscription>
        {
            new NewsletterSubscription { Id = 1, Email = "example@example.se" },
            new NewsletterSubscription { Id = 2, Email = "example@exaple.com" }
        };

          [HttpGet]
        public async Task<ActionResult<List<NewsletterSubscription>>> GetAll()
        {
            var dbSubscriptions = await _dbContext.NewsletterSubscriptions.ToListAsync();
            var allSubscriptions = new List<NewsletterSubscription>(subscriptions);
            allSubscriptions.AddRange(dbSubscriptions);
            return Ok(allSubscriptions);
        }

        
        [HttpGet("{id}")]
        public async Task<ActionResult<NewsletterSubscription>> GetOne(int id)
        {
            var subscription = await _dbContext.NewsletterSubscriptions.FindAsync(id);
            if (subscription == null)
            {
                return NotFound();
            }
            return Ok(subscription);
        }

        
        [HttpPost]
        public async Task<ActionResult<NewsletterSubscription>> PostNewsletterSubscription([FromBody] NewsletterSubscription newsletterSubscription)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            _dbContext.NewsletterSubscriptions.Add(newsletterSubscription);
            await _dbContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetOne), new { id = newsletterSubscription.Id }, newsletterSubscription);
        }


    

    }
}
