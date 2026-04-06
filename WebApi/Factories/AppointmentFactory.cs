using WebApi.Entities;
using WebApi.Models;

namespace WebApi.Factories;

public class AppointmentFactory
{
    public static AppointmentEntity Create(AppointmentModel model)
    {
        try
        {
            var userEntity = new AppointmentEntity
            {
                Name = model.Name,
                Email = model.Email,
               
            };

            return userEntity;
        }
        catch { }
        return null!;
    }
}