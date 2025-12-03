import Command from "../../structures/Command.js";

export default class Prices extends Command {
    constructor(client) {
        super(client, {
            name: 'prices',
            description: {
                content: 'Display OmesFN prices.',
                usage: 'prices',
                examples: ['prices'],
            },
            aliases: ['price'],
            category: 'info',
            cooldown: 3,
            permissions: {
                dev: false,
                client: ['SendMessages', 'ViewChannel', 'EmbedLinks'],
                user: [],
            },
            slashCommand: true,
        });
    }

    async run(ctx, args) {
        const embed = this.client.embed()
            .setColor(this.client.color.default)
            .setAuthor({ name: '💰 OmesFN Prices', iconURL: this.client.user.displayAvatarURL() })
            .setThumbnail(this.client.user.displayAvatarURL())
            .addFields([
                { name: '***BASIC***', value: `\`\`\`\nOne day - 5$\nOne week - 15$\nOne month - 25$\nLifetime - 55$\`\`\``, inline: false },
                { name: '***PREMIUM***', value: `\`\`\`\nOne day - 10$\nOne week - 25$\nOne month - 35$\nLifetime - 80$\`\`\``, inline: false },
            ])
            .setFooter({ text: `Requested by ${ctx.author.tag}`, iconURL: ctx.author.displayAvatarURL({ dynamic: true }) })
            .setTimestamp();

        return ctx.sendMessage({ embeds: [embed] });
    }
}
