using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApi.Data;
using WebApi.Models;

namespace WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public AppointmentController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

  
        [HttpGet]
        public async Task<ActionResult<List<Appointment>>> GetAll()
        {
            return Ok(await _dbContext.Appointments.ToListAsync());
        }

        
        [HttpGet("{id}")]
        public async Task<ActionResult<Appointment>> GetOne(int id)
        {
            var appointment = await _dbContext.Appointments.FindAsync(id);
            if (appointment == null)
            {
                return BadRequest("Appointment not found");
            }
            return Ok(appointment);
        }
        
        [HttpPost]
        public async Task<ActionResult<Appointment>> PostAppointment([FromBody] Appointment appointment)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            _dbContext.Appointments.Add(appointment);
            await _dbContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetOne), new { id = appointment.Id }, appointment);
        }

        
        [HttpDelete("{id}")]
        public async Task<ActionResult<List<Appointment>>> Delete(int id)
        {
            var appointment = await _dbContext.Appointments.FindAsync(id);
            if (appointment == null)
            {
                return BadRequest("Appointment not found");
            }

            _dbContext.Appointments.Remove(appointment);
            await _dbContext.SaveChangesAsync();
            return Ok(await _dbContext.Appointments.ToListAsync());
        }
    }
}
