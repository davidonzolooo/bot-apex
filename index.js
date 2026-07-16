const {
    Client,
    GatewayIntentBits,
    EmbedBuilder
} = require("discord.js");

const config = require("./config.json");

const ticketPanel = require("./commands/ticketpanel");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Eventi
 require("./events/ready")(client);
 require("./events/interactionCreate")(client);
 require("./events/guildMemberAdd")(client);

const prefix = "!";

client.on("messageCreate", async (message) => {

    if (message.author.bot) return;

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    switch (command) {

        case "pp": {

            const embed = new EmbedBuilder()
                .setColor("#ad0009")
                .setTitle("💰 PAYPAL")
                .setDescription("https://paypal.me/apexservicee")
                .setTimestamp();

            return message.channel.send({
                embeds: [embed]
            });

        }

        case "ticketpanel": {

            return ticketPanel.execute(message);

        }

    }

});

client.login(config.token);