print("Init config replica set");
rs.initiate({
  _id: "configReplSet",
  configsvr: true,
  members: [{ _id: 0, host: "configsvr:27019" }]
});

sleep(5000);

print("Init shard1");
shard1 = new Mongo("shard1:27018");
shard1.getDB("admin").runCommand({
  replSetInitiate: {
    _id: "shard1ReplSet",
    members: [{ _id: 0, host: "shard1:27018" }]
  }
});

sleep(5000);

print("Init shard2");
shard2 = new Mongo("shard2:27020");
shard2.getDB("admin").runCommand({
  replSetInitiate: {
    _id: "shard2ReplSet",
    members: [{ _id: 0, host: "shard2:27020" }]
  }
});

sleep(5000);

print("Connecting to mongos");
mongos = new Mongo("mongos:27017");
admin = mongos.getDB("admin");

print("Adding shards");
admin.runCommand({
  addShard: "shard1ReplSet/shard1:27018"
});

admin.runCommand({
  addShard: "shard2ReplSet/shard2:27020"
});

print("Enable sharding");
admin.runCommand({ enableSharding: "university" });

print("Sharding collections");

admin.runCommand({
  shardCollection: "university.enrollment",
  key: { studentId: "hashed" }
});

admin.runCommand({
  shardCollection: "university.grade",
  key: { studentId: "hashed" }
});

print('Sharding complete')