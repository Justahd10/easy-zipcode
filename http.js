/** 
 * @typedef {object} AddressFormat
 * @property {string} cep
 * @property {string} logradouro
 * @property {string} complemento
 * @property {string} unidade
 * @property {string} bairro
 * @property {string} localidade
 * @property {string} uf
 * @property {string} estado
 * @property {string} regiao
 * @property {string} ibge
 * @property {string} gia
 * @property {string} ddd
 * @property {string} siafi
 */

/**
 * @typedef {object} RequestResult
 * @property {boolean} success
 * @property {string | null} error
 * @property {AddressFormat | { erro: true }} data
 */


/**
 * @param {string} zipCode 
 * @returns {Promise<RequestResult>}
 */
export async function getAddressByZipCode(zipCode) {
  /** @type {RequestResult} */
  const result = { success: true, error: null, data: null }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${zipCode}/json/`);
    const data = await response.json();

    if (data.error) {
      throw new Error("Invalid zipCode format");
    };
    
    result.data = data;

  } catch (error) {
    if (error instanceof Error || error instanceof TypeError) {
      result.success = false
      result.error = error.message
    };
  }

  return result
}
