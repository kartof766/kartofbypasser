import Command from "../../structures/Command.js";

export default class FAQ extends Command {
    constructor(client) {
        super(client, {
            name: 'faq',
            description: {
                content: 'Display OmesFN FAQ.',
                usage: 'faq',
                examples: ['faq'],
            },
            aliases: [],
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
            .setAuthor({ name: '❓ OmesFN FAQ', iconURL: this.client.user.displayAvatarURL() })
            .setThumbnail(this.client.user.displayAvatarURL())
            .addFields([
                { name: 'Is the checker safe?', value: `> Yes, our checker is fully safe and no risk of getting RAT or something, <#1424011526771310663>`, inline: false },
                { name: 'Does it skip hits?', value: `> No, we don't skip anyhits, everything is fully UHQ 🙂`, inline: false },
                { name: 'How much CPM?', value: `> We can get up to 1500 CPM !`, inline: false },
            ])
            .setFooter({ text: `Requested by ${ctx.author.tag}`, iconURL: ctx.author.displayAvatarURL({ dynamic: true }) })
            .setTimestamp();

        return ctx.sendMessage({ embeds: [embed] });
    }
}
