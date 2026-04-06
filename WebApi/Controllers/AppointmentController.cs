using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApi.Models;
using System.Threading.Tasks;
using WebApi.Services;


namespace WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
        public class AppointmentController : ControllerBase
        {
            private readonly AppointmentService _appointmentService;

            public AppointmentController(AppointmentService appointmentService)
            {
                _appointmentService = appointmentService;
            }

            [HttpPost]
            public async Task<IActionResult> CreateAppointment(AppointmentModel model)
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                if (await _appointmentService.CheckAppointmentExistsAsync(model.Email))
                    return Conflict("An appointment with this email already exists.");

                var result = await _appointmentService.CreateAppointmentAsync(model);
                if (result)
                    return Created("", null);

                return BadRequest("Something went wrong");
            }
        }
}

