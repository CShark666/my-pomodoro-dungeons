using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class PomoQuestContext(DbContextOptions<PomoQuestContext> options) : DbContext(options)
    {
        public DbSet<PomoQuest> PomoQuests => Set<PomoQuest>();
    }
}