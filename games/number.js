const { EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } 	= require("discord.js")
const { Random }                                                     	= require('random-js')
const dh 	= require("../handlers/dataHandler.js")
const eh 	= require("../handlers/errorHandler.js")
const ch    = require('../handlers/cardHandler.js')
const xh	= require('../handlers/xpHandler.js')
const dev   = require('../handlers/dev.js')
const ah	= require('../handlers/assetHandler.js')

const colors	= ah.colors()
const random 	= new Random()
const emojis    = ah.dice()

async function main(interaction, bet, userStats, UID, num)
{
    let reward  = 0

    const low = new ButtonBuilder()
    .setCustomId("b_low")
    .setLabel("Lower")
    .setStyle(ButtonStyle.Danger)

    const equal = new ButtonBuilder()
    .setCustomId("b_equal")
    .setLabel("Equal")
    .setStyle(ButtonStyle.Secondary)

    const high = new ButtonBuilder()
    .setCustomId("b_high")
    .setLabel("Higher")
    .setStyle(ButtonStyle.Success)

    const row 	= new ActionRowBuilder().addComponents(low, equal, high)
    const embed = new EmbedBuilder()
    .setTitle("High or Low")
    .setDescription(`${num}`)

    let initial = await interaction.editReply({ embeds: [embed], components: [row] })

    end(userStats, interaction, embed, UID, row)
}

async function end(userStats, interaction, embed, UID, row)
{
    userStats.active_game = false;
    dh.userSave(userStats)

    await interaction.editReply({ embeds: [embed], components:[row]} })
}

module.exports =
{
    main,
}
