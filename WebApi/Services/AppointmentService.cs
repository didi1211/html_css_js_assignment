using WebApi.Models;

namespace WebApi.Services;

public class AppointmentService
{
    private readonly List<AppointmentModel> _appointments = new();

    public Task<bool> CreateAppointmentAsync(AppointmentModel model)
    {
        _appointments.Add(model);
        return Task.FromResult(true);
    }

    public Task<bool> CheckAppointmentExistsAsync(string email)
    {
        var exists = _appointments.Any(a => a.Email == email);
        return Task.FromResult(exists);
    }
}
