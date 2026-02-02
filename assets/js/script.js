 // Elementos HTML
    const inputMonto   = document.getElementById('montoenPeso')
    const selectMoneda = document.getElementById('moneda')
    const btnBuscar    = document.getElementById('btnBuscar')
    const resultadoConversion = document.getElementById('resultado')
    const mensajeError = document.getElementById('error')

    // Función de conversión
    async function convertirMoneda() {
      try {
        const montoPesos = Number(inputMonto.value)
        const codigoMoneda = selectMoneda.value

  // Validación Monto en CLP
        if (!montoPesos) {
          mensajeError.textContent = 'Ingrese Monto en CLP'
          resultadoConversion.textContent = ''
          return
        }

  // Validación Moneda
        if (!codigoMoneda) {
          mensajeError.textContent = 'Seleccione una moneda'
          resultadoConversion.textContent = ''
          return
        }
 
    

        const res = await fetch(`https://mindicador.cl/api/${codigoMoneda}`)
        const data = await res.json()

  // Validar que la API devuelva datos
        if (!data.serie || data.serie.length === 0) {
          mensajeError.textContent = 'No se encontraron datos para la moneda seleccionada'
          resultadoConversion.textContent = ''
          return
        }

        const valordeMoneda = data.serie[0].valor
        const resultado = montoPesos / valordeMoneda

        mensajeError.textContent = ''
        resultadoConversion.textContent = `Resultado: ${resultado.toFixed(2)} ${codigoMoneda.toUpperCase()}`
      } catch (error) {
        console.error('Error al convertir moneda:', error)
        mensajeError.textContent = 'Ocurrió un error en la conversión'
      }
    }

  // Evento del botón
    btnBuscar.addEventListener('click', convertirMoneda)

 


