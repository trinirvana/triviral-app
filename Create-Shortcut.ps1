$ws = New-Object -ComObject WScript.Shell
$s = $ws.CreateShortcut('C:\Users\trini\Desktop\TriViral.lnk')
$s.TargetPath = 'C:\Users\trini\Desktop\triviral-app\Launch-TriViral.bat'
$s.WorkingDirectory = 'C:\Users\trini\Desktop\triviral-app'
$s.Description = 'TriViral - Triathlon Viral Caption Engine'
$s.Save()
Write-Host "Shortcut created: C:\Users\trini\Desktop\TriViral.lnk"
