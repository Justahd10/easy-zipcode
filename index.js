let selectionContent = ""

// Interface isolation
const container = document.createElement("div");

container.id = "ease-cep-extension";
const shadowRoot = container.attachShadow({ mode: "open" });

shadowRoot.innerHTML = `
  <link rel="stylesheet" href="${chrome.runtime.getURL("styles.css")}">
  <div class="addr-details"></div>
`;

document.documentElement.appendChild(container);

/**
 * @param {string} zipCode
 * @returns {Promise<import("./http").RequestResult>}
 */
async function getAddressByZipCode(zipCode) {
  /** @type {import("./http").RequestResult} */
  const result = { success: true, error: null, data: null };

  try {
    const response = await fetch(`https://viacep.com.br/ws/${zipCode}/json/`);
    const data = await response.json();

    if (data.error) {
      throw new Error("Invalid zipCode format");
    }

    result.data = data;
  } catch (error) {
    if (error instanceof Error || error instanceof TypeError) {
      result.success = false;
      result.error = error.message;
    }
  }

  return result;
}

// Seleção dos elementos da interface
/** @type {HTMLDivElement} */
const addrDisplay = shadowRoot.querySelector(".addr-details")

document.documentElement.addEventListener("mouseup", async () => {
  selectionContent = window.getSelection().toString();
  selectionContent = selectionContent.replace(/\D/g, "");

  if (selectionContent.length === 8) {
    const result = await getAddressByZipCode(selectionContent);

    handleRequestResult(result);
  } else {
    addrDisplay.innerHTML = ``
  }
})

// Exibição do resultado da consulta
/** @param {import("./http").RequestResult} result  */
function handleRequestResult(result) {
  if (!result.success) {
    addrDisplay.innerHTML = (
      `<p>${result.error}</p>`
    )

  } else if (result.data.erro) {
    addrDisplay.innerHTML = (
      `<span>Formato de cep inválido</span>`
    )

  } else {
    addrDisplay.innerHTML = (
      `
      <div class="address-container">
        <p>Rua: ${result.data.logradouro}</p>
        <p>Bairro: ${result.data.bairro}</p>
        <p>Cidade: ${result.data.localidade}</p>
        <p>Estado: ${result.data.estado}</p>
        <p>CEP: ${result.data.cep}</p>
      </div>
      `
    )
  }
}
