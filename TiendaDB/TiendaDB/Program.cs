using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;
using TiendaDB.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
    });

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
// builder.Services.AddOpenApi();

// Añadiendo el generador Swagger a la colección de servicios
builder.Services.AddSwaggerGen();

//Agregamos la configuración para utilizar una base de datos en SQLServer
builder.Services.AddDbContext<TiendaContext>(options => options.UseSqlServer
    (builder.Configuration.GetConnectionString("cnTienda")));

// Definimos la nueva política de CORS para que la API sea accesible desde cualquier origen 
builder.Services.AddCors(options =>
{
    options.AddPolicy("NuevaPolitica", app =>
    {
        app.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();

}

// Activamos la nuueva política 
app.UseCors("NuevaPolitica");

// app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
