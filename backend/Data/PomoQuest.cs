namespace backend.Data
{
    public class PomoQuest
    {
        public int Id { get; set; }
        public string? Title { get; set; }
        public string? Description { get; set; }
        public QuestStatus Status { get; set; }
        public DateTime CreatedDate { get; set; }
        public int TotalTimeInMs { get; set; }
        public int TimeIntervalInMs { get; set; }
        public int TotalTimeRemending { get; set; }
    }

    public enum QuestStatus
    {
        Postponed,
        InProgress,
        Done
    }
}