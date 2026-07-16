const {
    Events,
    AttachmentBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

const {
    createCanvas,
    loadImage
} = require("@napi-rs/canvas");

module.exports = (client) => {

client.on(Events.GuildMemberAdd, async member => {

    const channel = member.guild.channels.cache.get("1491784405532938323");

    if (!channel) return;

    const canvas = createCanvas(1000, 350);
    const ctx = canvas.getContext("2d");

    // Sfondo
    const bg = await loadImage("https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000");
    ctx.drawImage(bg,0,0,canvas.width,canvas.height);

    // Overlay scuro
    ctx.fillStyle="rgba(0,0,0,.55)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    // Cerchio avatar
    const avatar = await loadImage(member.user.displayAvatarURL({
        extension:"png",
        size:512
    }));

    ctx.save();

    ctx.beginPath();
    ctx.arc(150,175,70,0,Math.PI*2);
    ctx.closePath();
    ctx.clip();

    ctx.drawImage(avatar,80,105,140,140);

    ctx.restore();

    // Testo

    ctx.fillStyle="#ffffff";
    ctx.font="bold 55px sans-serif";
    ctx.fillText(member.user.username,260,165);

    ctx.font="35px sans-serif";
    ctx.fillStyle="#d4d4d4";
    ctx.fillText(`Welcome to server!`,260,220);

    ctx.strokeStyle="#ad0009";
    ctx.lineWidth=10;
    ctx.strokeRect(20,20,960,310);

    const attachment = new AttachmentBuilder(canvas.toBuffer("image/png"),{
        name:"welcome.png"
    });

    const embed = new EmbedBuilder()

    .setColor("#ad0009")

    .setTitle(`Welcome ${member.user.username}`)

    .setDescription(`Yo ${member} 👋\n\nWelcome To **${member.guild.name}**!`)

    .setImage("attachment://welcome.png")

    .setThumbnail(member.user.displayAvatarURL())

    .setFooter({
        text:`Count: ${member.guild.memberCount}`
    });

    const buttons = new ActionRowBuilder()

    .addComponents(

        new ButtonBuilder()

        .setLabel("🌐 Website")

        .setStyle(ButtonStyle.Link)

        .setURL("https://apexshoponline.mysellauth.com/"),

        new ButtonBuilder()

        .setLabel("🎫 Ticket")

        .setStyle(ButtonStyle.Link)

        .setURL("https://discord.com/channels/1491784405075755109/1491819889592242437")

    );

    channel.send({
        content:`## Welcome ${member}! 🎉`,
        embeds:[embed],
        files:[attachment],
        components:[buttons]
    });

});

};