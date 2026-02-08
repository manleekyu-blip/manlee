@echo off
set GIT_PATH="C:\Program Files\Git\cmd\git.exe"
echo Configuring Git Identity...
%GIT_PATH% config user.email "manleekyu@gmail.com"
%GIT_PATH% config user.name "manleekyu"
echo Initializing Git Repository...
%GIT_PATH% init
%GIT_PATH% add .
%GIT_PATH% commit -m "Initial launch of Bio-Medical AI Lab"
%GIT_PATH% branch -M main
%GIT_PATH% remote add origin https://github.com/manleekyu-blip/manlee.git
echo Pushing to GitHub...
%GIT_PATH% push -u origin main
echo Done!
pause
