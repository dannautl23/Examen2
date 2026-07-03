using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TiendaDB.Models;

namespace TiendaAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriasController : ControllerBase
    {
        private readonly TiendaContext _baseDatos;

        public CategoriasController(TiendaContext baseDatos)
        {
            _baseDatos = baseDatos;
        }

        [HttpGet]
        [Route("ListaCategorias")]
        public async Task<IActionResult> Lista()
        {
            var listaCategorias = await _baseDatos.Categorias.ToListAsync();
            return Ok(listaCategorias);
        }
    }
}