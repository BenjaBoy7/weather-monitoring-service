exports.up = function(knex) {
  return knex.schema.createTable('weather_readings', function(t) {
    t.increments('id').primary();
    t.string('city_name').notNullable().index();
    t.float('temperature_c').notNullable();
    t.integer('humidity_percent').notNullable();
    t.timestamp('recorded_at').notNullable().defaultTo(knex.fn.now());
  }).then(function() {
    return knex.raw('CREATE INDEX idx_city_recorded_at ON weather_readings (city_name, recorded_at)');
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('weather_readings');
};
