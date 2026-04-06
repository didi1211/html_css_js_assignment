using System.ComponentModel.DataAnnotations;

namespace WebApi.Entities;

        public class AppointmentEntity
        {
            [Key]
            public int Id { get; set; }
            public string Name { get; set; } = null!;
            public string LastName { get; set; } = null!;
            public string Email { get; set; } = null!;
            public string Specialist { get; set; } = null!;

            [DataType(DataType.Date)]
            public DateTime Date { get; set; }
    
            [DataType(DataType.Time)]
            public TimeSpan Time { get; set; }







}
    




