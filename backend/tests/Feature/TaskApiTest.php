<?php

namespace Tests\Feature;

use App\Models\Task;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Carbon\Carbon;
use Tests\TestCase;

class TaskApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_returns_pagination_meta(): void
    {
        Task::factory()->count(12)->create();

        $response = $this->getJson('/api/tasks');

        $response->assertOk()
            ->assertJsonStructure([
                'data',
                'meta' => ['total', 'per_page', 'current_page', 'last_page', 'from', 'to'],
            ])
            ->assertJsonPath('meta.per_page', 10)
            ->assertJsonPath('meta.current_page', 1);
    }

    public function test_index_filters_search_sort_pagination(): void
    {
        Task::factory()->create([
            'title' => 'Alpha task',
            'description' => 'This has Alpha content',
            'due_date' => Carbon::now()->addDay(),
            'priority' => 'high',
            'status' => 'pending',
        ]);

        Task::factory()->create([
            'title' => 'Beta task',
            'description' => 'This has Beta content',
            'due_date' => Carbon::now()->addDays(2),
            'priority' => 'low',
            'status' => 'pending',
        ]);

        Task::factory()->create([
            'title' => 'Completed task',
            'description' => 'Irrelevant',
            'due_date' => Carbon::now()->addDays(3),
            'priority' => 'medium',
            'status' => 'completed',
        ]);

        $response = $this->getJson(
            '/api/tasks?search=alpha&sort_by=due_date&sort_direction=asc&per_page=1&page=1',
        );

        $response->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Alpha task')
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('meta.per_page', 1)
            ->assertJsonPath('meta.current_page', 1);
    }
}
