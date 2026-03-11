const zod = require("zod");

const timeSchema = zod.object({
    date: zod.coerce.date(),
    time:zod.number()
})

module.exports = {timeSchema};