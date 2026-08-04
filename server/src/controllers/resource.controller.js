import Comment from "../models/Comment.js";
import Resource from "../models/Resource.js";
import { getPagination, paginationPayload } from "../utils/query.js";

export async function getAllResources(req, res) {
  const { limit, page, skip } = getPagination(req.query);
  const filter = req.query.type ? { type: req.query.type } : {};
  const [resources, total] = await Promise.all([
    Resource.find(filter)
      .populate("language", "name logo color")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Resource.countDocuments(filter),
  ]);
  res.json(paginationPayload(resources, total, page, limit));
}

export async function getResourceById(req, res) {
  const resource = await Resource.findById(req.params.id).populate(
    "language",
    "name logo color",
  );
  if (!resource)
    return res.status(404).json({ message: "Ռեսուրսը չի գտնվել։" });
  return res.json(resource);
}

export async function createResource(req, res) {
  const resource = await Resource.create(req.body);
  await resource.populate("language", "name logo color");
  res.status(201).json(resource);
}

export async function updateResource(req, res) {
  const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate("language", "name logo color");
  if (!resource)
    return res.status(404).json({ message: "Ռեսուրսը չի գտնվել։" });
  return res.json(resource);
}

export async function deleteResource(req, res) {
  const resource = await Resource.findByIdAndDelete(req.params.id);
  if (!resource)
    return res.status(404).json({ message: "Ռեսուրսը չի գտնվել։" });
  await Comment.deleteMany({ resourceId: resource._id });
  return res.json({ message: "Ռեսուրսը ջնջվեց։" });
}
