using System.ComponentModel.DataAnnotations;

namespace WebApi.Models
{
    public class AppointmentModel
    {

        [Required]
        public string Name { get; set; } = null!;
        [Required]
        public string Email { get; set; } = null!;
        [Required]
        public string Specialist { get; set; } = null!;
        [Required]
        public DateTime AppointmentDate { get; set; }




        
  




    }
}
