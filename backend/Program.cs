using backend.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<PomoQuestContext>(
    (op) => op.UseSqlite(
        builder.Configuration.GetConnectionString("Default")));

builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

var pomoPomoQuest = app.MapGroup("/api/pomo-quest");

pomoPomoQuest.MapGet("/", GetAllPomoQuest);
pomoPomoQuest.MapGet("/{id}", GetQuest);
pomoPomoQuest.MapPost("/", CreateQuest);
pomoPomoQuest.MapPut("/time/{id}", UpdateTimeQuest);
pomoPomoQuest.MapPut("/quest/{id}", UpdateQuest);
pomoPomoQuest.MapDelete("/{id}", DeleteQuest);

app.Run();


// PomoQuest
async Task<IResult> GetAllPomoQuest(PomoQuestContext context)
{
    return TypedResults.Ok(await context.PomoQuests.ToArrayAsync());
}

async Task<IResult> GetQuest(int id, PomoQuestContext context)
{
    return await context.PomoQuests.FindAsync(id)
        is PomoQuest quest
            ? TypedResults.Ok(quest)
            : TypedResults.NotFound();
}

async Task<IResult> CreateQuest(PomoQuest quest, PomoQuestContext context)
{
    quest.CreatedDate = DateTime.Now;
    context.PomoQuests.Add(quest);
    await context.SaveChangesAsync();

    return TypedResults.Created($"/pomo-quest/{quest.Id}", quest);
}

async Task<IResult> UpdateTimeQuest(int id, PomoQuest inputPomoQuest, PomoQuestContext context)
{
    var pomoQuest = await context.PomoQuests.FindAsync(id);

    if (pomoQuest is null) return TypedResults.NotFound();

    pomoQuest.TotalTimeRemending = inputPomoQuest.TotalTimeRemending;

    await context.SaveChangesAsync();

    return TypedResults.NoContent();

}

async Task<IResult> UpdateQuest(int id, PomoQuest inputPomoQuest, PomoQuestContext context)
{
    var pomoQuest = await context.PomoQuests.FindAsync(id);

    if (pomoQuest is null) return TypedResults.NotFound();

    pomoQuest.Title = inputPomoQuest.Title;
    pomoQuest.Description = inputPomoQuest.Description;
    pomoQuest.TotalTimeInMs = inputPomoQuest.TotalTimeInMs;
    pomoQuest.TimeIntervalInMs = inputPomoQuest.TimeIntervalInMs;


    await context.SaveChangesAsync();

    return TypedResults.NoContent();

}

async Task<IResult> DeleteQuest(int id, PomoQuestContext context)
{
    if (await context.PomoQuests.FindAsync(id) is PomoQuest pomoQuest)
    {
        context.PomoQuests.Remove(pomoQuest);
        await context.SaveChangesAsync();
        return TypedResults.NoContent();
    }

    return TypedResults.NotFound();
}
