const { z } = require("zod")

const bookValidationSchema = z.object({
  nomi: z
    .string({ required_error: "Nomi kiritilishi shart" })
    .min(1, "Nomi bo'sh bo'lmasligi kerak"),

  janr: z
    .string({ required_error: "Janr kiritilishi shart" })
    .min(1, "Janr bo'sh bo'lmasligi kerak"),

  muallif: z
    .string({ required_error: "Muallif ID kiritilishi shart" })
    .length(24, "Muallif ID 24 ta belgidan iborat bo'lishi kerak"),

  sahifasi: z
    .number({ required_error: "Sahifasi kiritilishi shart" })
    .positive("Sahifalar soni musbat bo'lishi kerak"),

  sotuvdaBor: z
    .boolean()
    .optional()
    .default(true)
})

const validateBook = (req, res, next) => {
  try {
    req.body = bookValidationSchema.parse(req.body)
    next()
  } catch (error) {
    return res.status(400).json({
      message: "Validation xatosi",
      errors: error.errors.map((e) => ({
        field: e.path[0],
        message: e.message
      }))
    })
  }
}

module.exports = { validateBook, bookValidationSchema }