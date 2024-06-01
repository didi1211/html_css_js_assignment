using System.ComponentModel.DataAnnotations;

namespace WebApi.Models;

public class Appointment
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Name { get; set; } = string.Empty;

    [Required]
    public string Email { get; set; } = null!;

    [Required]
    public string Specialist { get; set; } = null!;

    [Required]
    [DataType(DataType.DateTime)]
    public DateTime DateTime { get; set; }



}
