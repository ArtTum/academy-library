import Language from "../models/Language.js";

export const getAllLanguages = async (req, res) => {
  try {
    const languages = await Language.find();
    res.json(languages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLanguageById = async (req, res) => {
  try {
    const language = await Language.findById(req.params.id);
    if (!language)
      return res.status(404).json({ message: "Language not found" });

    res.json(language);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createLanguage = async (req, res) => {
  try {
    const language = new Language(req.body);
    const saved = await language.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateLanguage = async (req, res) => {
  try {
    const updated = await Language.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteLanguage = async (req, res) => {
  try {
    await Language.findByIdAndDelete(req.params.id);
    res.json({ message: "Language deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};