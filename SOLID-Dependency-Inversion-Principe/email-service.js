// Simule la lib externe (ex: sendgrid)
const sendgridClient = {
  async sendEmail(payload) {
    console.log(`[SENDGRID] → Email envoyé`, payload);
  },
};

function createMailProvider(provider) {
  if (typeof provider.send !== "function") {
    throw new Error("MailProvider invalide : fonction send() requise");
  }
  return provider;
}

function sendGridProvider(client) {
  return createMailProvider({
    async send(message) {
      await client.sendEmail({
        to: message.to,
        from: message.from,
        subject: message.subject,
        text: message.text,
        html: message.html,
      });
    }
  });
}

function fakeMailProvider() {
  const store = [];

  return createMailProvider({
    async send(message) {
      store.push({ ...message, sentAt: new Date() });
      console.log("[FAKE] Email stocké:", message.to);
    },
    getHistory() {
      return store;
    },
    count() {
      return store.length;
    }
  });
}

class EmailService {
  constructor(mailProvider) {
    this.mailProvider = mailProvider;
  }

  async sendWelcomeEmail(user) {
    const message = {
      to: user.email,
      from: "noreply@platform.com",
      subject: "Bienvenue !",
      text: `Salut ${user.firstName}, merci pour ton inscription !`,
      html: `<p><strong>Salut ${user.firstName}</strong>, merci pour ton inscription !</p>`
    };

    await this.mailProvider.send(message);
  }
}

const prodProvider = sendGridProvider(sendgridClient);
const emailServiceProd = new EmailService(prodProvider);

emailServiceProd.sendWelcomeEmail({ firstName: "Kenan", email: "kenan@example.com" });

const testProvider = fakeMailProvider();
const emailServiceTest = new EmailService(testProvider);

(async () => {
  await emailServiceTest.sendWelcomeEmail({ firstName: "Alice", email: "alice@test.com" });

  console.log("Historique :", testProvider.getHistory());
  console.log("Nombre d'emails envoyés :", testProvider.count());
})();
