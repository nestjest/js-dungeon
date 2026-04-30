$ErrorActionPreference = 'Stop'

$repoRoot = (git rev-parse --show-toplevel).Trim()
$remoteUrl = (git -C $repoRoot remote get-url origin).Trim()
$distPath = Join-Path $repoRoot 'dist'

if (-not (Test-Path $distPath)) {
  throw 'dist directory was not found. Run npm run build before deployment.'
}

$worktreePath = Join-Path ([System.IO.Path]::GetTempPath()) ("js-dungeon-gh-pages-" + [System.Guid]::NewGuid())

git clone --branch gh-pages --single-branch $remoteUrl $worktreePath
if ($LASTEXITCODE -ne 0) {
  Remove-Item -Path $worktreePath -Recurse -Force -ErrorAction SilentlyContinue
  git clone --no-checkout $remoteUrl $worktreePath
  if ($LASTEXITCODE -ne 0) {
    throw 'Unable to clone repository for deployment.'
  }

  Push-Location $worktreePath
  try {
    git checkout --orphan gh-pages
    if ($LASTEXITCODE -ne 0) {
      throw 'Unable to create gh-pages branch.'
    }
  }
  finally {
    Pop-Location
  }
}

Push-Location $worktreePath
try {
  Get-ChildItem -Force | Where-Object { $_.Name -ne '.git' } | Remove-Item -Recurse -Force
  Copy-Item -Path (Join-Path $distPath '*') -Destination $worktreePath -Recurse -Force
  New-Item -Path (Join-Path $worktreePath '.nojekyll') -ItemType File -Force | Out-Null

  git add -A

  $status = git status --porcelain
  if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host 'No deployment changes to publish.'
    exit 0
  }

  git commit -m 'Deploy to GitHub Pages'
  git push origin gh-pages
}
finally {
  Pop-Location
  Remove-Item -Path $worktreePath -Recurse -Force -ErrorAction SilentlyContinue
}
