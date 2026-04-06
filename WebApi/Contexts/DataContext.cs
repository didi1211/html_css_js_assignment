using Microsoft.EntityFrameworkCore;
using WebApi.Entities;

namespace WebApi.Contexts
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        public DbSet<AppointmentEntity> Appointments { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Om du behöver konfigurera ytterligare entiteter kan du lägga till det här
            // Exempel:
            // modelBuilder.Entity<AnotherEntity>().HasKey(x => x.SomeProperty);
        }
    }
}
