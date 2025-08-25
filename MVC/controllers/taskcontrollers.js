const TaskModels = require("../models/taskModels");

module.exports.getTask = async (req, res) => {
  const tasks = await TaskModels.find();
  res.send(tasks);
};

module.exports.saveTask = async (req, res) => {
  const { task } = req.body;
  TaskModels.create({ task })
    .then((data) => {
      console.log("save successfuly");
      res.status(201).send(data);
    })
    .catch((err) => {
      console.log(err);
      res.send({ error: err, msg: "somthing wrong" });
    });
};

module.exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { task } = req.body;

  TaskModels.findByIdAndUpdate(id, { tasks })
    .then(() => res.send("update successfully"))
    .catch((err) => {
      console.log(err);
      res.send({ error: err, msg: "somthing wrong" });
    });
};

module.exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  TaskModels.findByIdAndDelete(id)
    .then(() => {
      console.log("Delete Successfully");
    })
    .catch((err) => {
      console.log(err);
      res.send({ error: err, msg: "something want wrong" });
    });
};
