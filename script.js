
document.getElementById("meuForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(this);

    try {
        const resposta = await fetch("https://script.google.com/macros/s/AKfycbz-JoPpVtHBuw_IzHBY5ookO7qDegDZNHUR3XtICqRj8nbn5mJ2hbJb4Okx7IWtg5lh/exec", {
            method: "POST",
            body: formData
        });

        if (resposta.ok) {
            document.getElementById("status").innerText = "Enviado com sucesso!";
            this.reset();
        } else {
            document.getElementById("status").innerText = "Erro ao enviar.";
        }

    } catch (err) {
        document.getElementById("status").innerText = "Erro de conexão.";
    }
});

