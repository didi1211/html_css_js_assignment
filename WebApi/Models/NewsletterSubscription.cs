using System.ComponentModel.DataAnnotations;

namespace WebApi.Models;


    public class NewsletterSubscription
{
    [Key]
    public int Id { get; set; }

    [Required]
    [EmailAddress]
    public string Email { get; set; } = null!;
}


