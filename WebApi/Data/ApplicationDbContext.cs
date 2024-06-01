using Microsoft.EntityFrameworkCore;
using WebApi.Models;
using static WebApi.Models.Appointment;

namespace WebApi.Data;


    
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions options) : base(options)
        {
        }

    public DbSet<Appointment> Appointments { get; set; }
    public DbSet<NewsletterSubscription> NewsletterSubscriptions { get; set; }
}



