using Microsoft.EntityFrameworkCore;
using WebApi.Models;

namespace WebApi.Data
{
    public class DataInitializer
    {
        private readonly ApplicationDbContext _dbContext;

        public DataInitializer(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public void MigrateData()
        {
            _dbContext.Database.Migrate();
            SeedData();
            _dbContext.SaveChanges();
        }

        private void SeedData()
        {
            if (!_dbContext.Appointments.Any(e => e.Name == "Diana"))
            {
                _dbContext.Add(new Appointment
                {
                    Name = "Diana",
                    Email = "admin@admin.com",
                    Specialist = "2",
                    DateTime = new DateTime(2024, 6, 29, 15, 0, 0),
                
                });
            }
        }

    }

}
