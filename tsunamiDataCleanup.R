# Tsunami Data Cleanup

install.packages("readr")
library(readr)

# Reading in the tsunami tsv
df<-readr::read_tsv("tsunamis2025.tsv")
print(df)

# Removing unwanted columns:
unwantedCol <- c("Mo", "Dy", "Hr", "Mn", "Sec", "Vol", "More Info", "Deposits", "Number of Runups", "Tsunami Magnitude (Abe)", 
                 "Deaths", "Death Description", "Missing", "Missing Description", "Injuries", "Injuries Description", "Damage ($Mil)",
                 "Damage Description", "Houses Destroyed", "Houses Destroyed Description", "Houses Damaged", "Houses Damaged Description", 
                 "Total Deaths", "Total Death Description", "Total Missing", "Total Missing Description", "Total Injuries", 
                 "Total Injuries Description", "Total Damage ($Mil)", "Total Damage Description", "Total Houses Destroyed", 
                 "Total Houses Destroyed Description", "Total Houses Damaged", "Total Houses Damaged Description", "Search Parameters")

for(i in unwantedCol){
  df[[i]] <- NULL
}

# Removing unwanted row values

tsunamiClean <- df
for(i in -1:2){
  print(i)
  tsunamiClean <- subset(tsunamiClean, tsunamiClean$`Tsunami Event Validity` != i) # Removing uncertain or unlikely tsunamis
}

tsunamiClean <- subset(tsunamiClean, tsunamiClean$`Tsunami Cause Code` != 0) # Removing unknown causes

# Writing out to a csv
write.csv(tsunamiClean,"~/tsunamiClean.csv", row.names = FALSE)



